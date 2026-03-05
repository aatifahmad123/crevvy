import { redirect } from 'next/navigation';
import { getAuthToken, verifyToken } from '@/lib/auth';

export default async function DashboardRootPage() {
    const token = await getAuthToken();

    if (!token) {
        redirect('/login');
    }

    const decoded: any = verifyToken(token);

    if (!decoded || !decoded.role) {
        redirect('/login');
    }

    // Redirect to the appropriate dashboard based on role
    redirect(`/dashboard/${decoded.role}`);
}
