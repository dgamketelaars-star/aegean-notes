import { Link } from "react-router-dom";
import { SITE_NAME } from "@/data/posts";
import Legal from "./Legal";

const Privacy = () => (
  <Legal title="Privacy" updated="28 December 2026">
    <p>
      {SITE_NAME} is a portfolio project. It has no backend, uses no analytics and sets no tracking cookies. This page
      explains the little that does happen with your data.
    </p>
    <h2>Forms</h2>
    <p>
      The newsletter and contact forms are demonstrations. What you type is checked in your browser and then discarded.
      Nothing is sent, stored or shared.
    </p>
    <h2>Your browser’s storage</h2>
    <p>
      If you switch between light and dark mode, your choice is saved in your browser’s local storage so the site
      remembers it next time. You can clear it at any time in your browser settings.
    </p>
    <h2>Fonts and hosting</h2>
    <p>
      The site is hosted on GitHub Pages and loads its typeface from Google Fonts. Both services may receive your IP
      address as part of serving the files, under their own privacy policies.
    </p>
    <h2>Questions</h2>
    <p>
      If anything here is unclear, <Link to="/contact">send a message</Link>.
    </p>
  </Legal>
);

export default Privacy;
