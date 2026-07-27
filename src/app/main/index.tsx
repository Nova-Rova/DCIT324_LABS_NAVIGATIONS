import { useEffect } from 'react';
import { useRouter } from 'expo-router';

export default function MainIndex() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/main/dashboard');
  }, [router]);

  return null;
}
