import { useEffect } from 'react';
import { useRouter } from 'expo-router';

export default function DashboardIndex() {
  const router = useRouter();

  useEffect(() => {
    router.replace('home');
  }, [router]);

  return null;
}
