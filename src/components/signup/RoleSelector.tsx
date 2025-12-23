import React, { type FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Check } from 'lucide-react';
import type { RootState } from '@/types';
import { setSelectedJobId, setJobName, setPackageName, setEnforcePackageTerms, setPackageTerms, setPackageId, setFormField } from '../../store/slices/signupSlice';
import { useGetPackageQuery } from '../../store/api/authApi';
import { ensureHttpOrHttps } from '../../utils/urlHelper';

interface Job {
  _id: string;
  name_en: string;
  name_he: string;
  icon?: string;
  packageId?: string | { _id: string };
}

interface RoleSelectorProps {
  jobs: Job[];
  selectedJobId: string | null;
  onSelect?: (jobId: string) => void;
  disabled?: boolean;
}

const RoleSelector: FC<RoleSelectorProps> = ({ jobs, selectedJobId, onSelect, disabled = false }) => {
  const dispatch = useDispatch();
  const language = useSelector((state: RootState) => state.auth.language) ?? 'en';
  const isDirectionLtr = language === 'en';
  const fromMarketingPage = useSelector((state: RootState) => state.signup.fromMarketingPage);
  const packageId = useSelector((state: RootState) => state.signup.packageId);

  // Fetch package if job has packageId (similar to JobTypeSelect)
  const job = Array.isArray(jobs) ? jobs.find(j => j._id === selectedJobId) ?? null : null;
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

  const handleSelect = (jobId: string): void => {
    if (disabled) return;
    if (!Array.isArray(jobs)) return;

    const selectedJob = jobs.find(j => j._id === jobId);
    if (selectedJob) {
      const jobName = isDirectionLtr ? selectedJob.name_en : selectedJob.name_he;
      dispatch(setSelectedJobId(jobId));
      dispatch(setJobName(jobName));
      dispatch(setFormField({ field: 'jobId', value: jobId }));

      // If job has package, it will be loaded via useGetPackageQuery
      if (!selectedJob.packageId) {
        // Clear package details if no package
        dispatch(setPackageName(null));
        dispatch(setEnforcePackageTerms(false));
        dispatch(setPackageTerms(null));
        dispatch(setPackageId(null));
      }
    }

    if (onSelect) {
      onSelect(jobId);
    }
  };

  if (!jobs || !Array.isArray(jobs) || jobs.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500">
        <p>Loading job types...</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      {jobs.map((job) => {
        const isSelected = selectedJobId === job._id;
        const jobName = isDirectionLtr ? job.name_en : job.name_he;

        return (
          <button
            key={job._id}
            type="button"
            onClick={() => handleSelect(job._id)}
            disabled={disabled}
            className={`
              p-4 border text-left transition-all duration-300 relative overflow-hidden group rounded-xl
              ${isSelected
                ? `bg-blue-600 border-blue-600 text-white shadow-[0px_0px_1px_rgba(26,32,79,0.32),_0px_1px_2px_rgba(26,32,79,0.32),_0px_4px_8px_rgba(26,32,79,0.08),_0px_16px_32px_rgba(26,32,79,0.08)] hover:shadow-[0px_0px_1px_rgba(26,32,79,0.32),_0px_1px_2px_rgba(26,32,79,0.32),_0px_8px_16px_rgba(26,32,79,0.12),_0px_32px_64px_rgba(26,32,79,0.12)]`
                : 'bg-white border-slate-100 text-slate-600 hover:border-blue-200 hover:bg-slate-50 shadow-sm hover:shadow-md'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {/* Icon placeholder - you can add icons based on job type if needed */}
            <div className={`text-2xl mb-2 transition-transform duration-300 ${isSelected ? 'scale-110' : 'group-hover:scale-110'}`}>
              {job.icon ?? '👷'}
            </div>
            <div className="text-sm font-bold">{jobName}</div>
            {isSelected && (
              <div className="absolute top-3 right-3 animate-fade-in">
                <Check size={16} className="text-white" />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default RoleSelector;
