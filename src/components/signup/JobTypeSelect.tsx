import React, { type FC, type ChangeEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Users, Settings } from 'lucide-react';
import type { RootState } from '@/types';
import { setSelectedJobId, setJobName, setPackageName, setEnforcePackageTerms, setPackageTerms, setPackageId, setFormField } from '../../store/slices/signupSlice';
import { useGetPackageQuery } from '../../store/api/authApi';
import { ensureHttpOrHttps } from '../../utils/urlHelper';

interface Job {
  _id: string;
  name_en: string;
  name_he: string;
  packageId?: string | { _id: string };
}

interface JobTypeSelectProps {
  jobs: Job[] | undefined;
  disabled?: boolean;
  onJobChange?: (jobId: string) => void;
}

const JobTypeSelect: FC<JobTypeSelectProps> = ({ jobs, disabled, onJobChange }) => {
  const dispatch = useDispatch();
  const selectedJobId = useSelector((state: RootState) => state.signup.selectedJobId);
  const isDirectionLtr = useSelector((state: RootState) => state.auth.language === 'en' || !state.auth.language);
  const fromMarketingPage = useSelector((state: RootState) => state.signup.fromMarketingPage);
  const packageId = useSelector((state: RootState) => state.signup.packageId);

  // Fetch package if job has packageId
  const job = jobs?.find(j => j._id === selectedJobId);
  const jobPackageId = typeof job?.packageId === 'object' ? job.packageId._id : job?.packageId;
  const shouldFetchPackage = selectedJobId && (jobPackageId ?? (fromMarketingPage && packageId));

  const { data: packageData } = useGetPackageQuery(
    (fromMarketingPage && packageId) ? packageId : jobPackageId ?? '',
    { skip: !shouldFetchPackage }
  );

  // Handle package details when package data is loaded
  React.useEffect(() => {
    if (packageData?.package) {
      const pkg = packageData.package;
      dispatch(setPackageName(pkg.name));

      if (pkg.needToAcceptServiceTerms) {
        dispatch(setEnforcePackageTerms(true));
        const termsUrl = ensureHttpOrHttps(pkg.packageTerms);
        dispatch(setPackageTerms(termsUrl));
      } else {
        dispatch(setEnforcePackageTerms(false));
        dispatch(setPackageTerms(null));
      }
    }
  }, [packageData, dispatch]);

  const handleJobChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    const newJobId = e.target.value;
    dispatch(setSelectedJobId(newJobId));
    dispatch(setFormField({ field: 'jobId', value: newJobId }));

    const selectedJob = jobs?.find(j => j._id === newJobId);
    if (selectedJob) {
      const jobName = isDirectionLtr ? selectedJob.name_en : selectedJob.name_he;
      dispatch(setJobName(jobName));

      // If job has package, it will be loaded via useGetPackageQuery
      if (selectedJob.packageId) {
        // Package will be loaded automatically
      } else {
        // Clear package details if no package
        dispatch(setPackageName(null));
        dispatch(setEnforcePackageTerms(false));
        dispatch(setPackageTerms(null));
        dispatch(setPackageId(null));
      }
    }

    if (onJobChange) {
      onJobChange(newJobId);
    }
  };

  return (
    <div className="relative">
      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 z-10">
        <div className="relative">
          <Users size={20} />
          <Settings
            size={10}
            className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5"
          />
        </div>
      </div>
      <select
        value={selectedJobId ?? ''}
        onChange={handleJobChange}
        disabled={disabled}
        className={`
          w-full px-4 py-3.5 pl-11 pr-4 rounded-xl outline-none transition-all duration-300 border
          bg-slate-50 border-slate-200 text-slate-900
          focus:bg-white focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]
          disabled:opacity-50 disabled:cursor-not-allowed
          appearance-none cursor-pointer
        `}
      >
        <option value="">Select Job Type</option>
        {jobs?.map((job) => (
          <option key={job._id} value={job._id}>
            {isDirectionLtr ? job.name_en : job.name_he}
          </option>
        ))}
      </select>
      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
        <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
};

export default JobTypeSelect;
