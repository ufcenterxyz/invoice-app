import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function useNavigate() {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  const [targetPath, setTargetPath] = useState<string | null>(null);

  useEffect(() => {
    if (targetPath) {
      router.prefetch(targetPath);
    }
  }, [targetPath, router]);

  const navigate = useCallback(
    async (path: string) => {
      setIsNavigating(true);
      setTargetPath(path);

      const timeout = setTimeout(() => {
        router.push(path);
      }, 100);

      return () => clearTimeout(timeout);
    },
    [router]
  );

  return { navigate, isNavigating };
}

export function useNavigateWithState(path: string) {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    router.prefetch(path);
  }, [path, router]);

  const navigate = useCallback(() => {
    setIsNavigating(true);
    setTimeout(() => {
      router.push(path);
    }, 100);
  }, [path, router]);

  return { navigate, isNavigating };
}
