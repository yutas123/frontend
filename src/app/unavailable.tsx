import { HttpError } from '@/modules/Error/components';

export default function NotFound() {
  return <HttpError statusCode={500} />;
}
