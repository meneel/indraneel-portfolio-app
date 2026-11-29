import { ARTICLE } from "../../content";
import { DocPage, docMetadata } from "../../DocPage";

export const metadata = docMetadata(ARTICLE);
export default function Page() {
  return <DocPage d={ARTICLE} />;
}
