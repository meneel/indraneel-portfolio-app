import { HIRE } from "../content";
import { DocPage, docMetadata } from "../DocPage";

export const metadata = docMetadata(HIRE);
export default function Page() {
  return <DocPage d={HIRE} />;
}
