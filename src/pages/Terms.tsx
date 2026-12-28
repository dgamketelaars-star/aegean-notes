import { SITE_NAME } from "@/data/posts";
import Legal from "./Legal";

const Terms = () => (
  <Legal title="Terms of use" updated="28 December 2026">
    <p>
      {SITE_NAME} is a portfolio project. The author and the stories are fictional and written to demonstrate the design
      of a personal blog.
    </p>
    <h2>Information, not advice</h2>
    <p>
      Practical stories, such as those about visas, renting or travel, are general and illustrative. Rules, prices and
      timetables change. Always check official and current sources before making decisions.
    </p>
    <h2>Content and images</h2>
    <p>The text and images on this site may not be republished without permission.</p>
    <h2>Links</h2>
    <p>Links to other websites are provided for convenience. This site is provided as is, without warranties of any kind.</p>
  </Legal>
);

export default Terms;
