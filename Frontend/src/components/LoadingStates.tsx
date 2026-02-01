import { motion } from "framer-motion";

interface LoadingSpinnerProps {
  size?: "small" | "medium" | "large";
  text?: string;
}

export const LoadingSpinner = ({
  size = "medium",
  text,
}: LoadingSpinnerProps) => {
  const sizeClasses = {
    small: "w-6 h-6",
    medium: "w-12 h-12",
    large: "w-16 h-16",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      <motion.div
        className={`${sizeClasses[size]} border-4 border-primary/20 border-t-primary rounded-full`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      {text && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-muted-foreground text-sm"
        >
          {text}
        </motion.p>
      )}
    </div>
  );
};

interface SkeletonCardProps {
  className?: string;
}

export const SkeletonCard = ({ className = "" }: SkeletonCardProps) => {
  return (
    <div className={`p-6 rounded-2xl bg-card animate-pulse ${className}`}>
      <div className="w-16 h-16 bg-secondary rounded-2xl mb-4" />
      <div className="h-6 bg-secondary rounded-lg w-3/4 mb-2" />
      <div className="h-4 bg-secondary rounded-lg w-full mb-4" />
      <div className="flex gap-2">
        <div className="h-6 bg-secondary rounded-full w-16" />
        <div className="h-6 bg-secondary rounded-full w-16" />
        <div className="h-6 bg-secondary rounded-full w-16" />
      </div>
    </div>
  );
};

interface LoadingSkeletonProps {
  count?: number;
  type?: "card" | "list";
}

export const LoadingSkeleton = ({
  count = 4,
  type = "card",
}: LoadingSkeletonProps) => {
  if (type === "list") {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="p-5 rounded-2xl bg-card animate-pulse">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="h-5 bg-secondary rounded-lg w-3/4 mb-2" />
                <div className="h-4 bg-secondary rounded-lg w-1/2" />
              </div>
              <div className="w-6 h-6 bg-secondary rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};
