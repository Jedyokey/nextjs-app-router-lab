import Link from "next/link"
import { AcfPage, ACF_EMAIL, ACF_UPDATED } from "@/components/arcani/acf-page"

export const metadata = {
    title: "Terms of Service | Arcani Content Factory",
    description: "Terms of Service for the Arcani Content Factory internal production tool.",
}

export default function ArcaniTermsPage() {
    return (
        <AcfPage title="Terms of Service" subtitle={`Last updated: ${ACF_UPDATED}`}>
            <p>
                These Terms of Service apply to the internal production tool (&quot;the Tool&quot;) operated by Arcani Content Factory, a subsidiary
                of Arcani Digital Labs. The Tool is used only by the Arcani Content Factory team to produce and manage content for our YouTube
                channel, <a href="https://www.youtube.com/@UntoldCrimesTV" target="_blank" rel="noopener noreferrer">Untold Crimes &amp; Mysteries</a>.
            </p>

            <h2>1. YouTube Terms of Service</h2>
            <p>
                The Tool uses YouTube API Services. By using the Tool, you agree to be bound by the{" "}
                <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a> and the{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.
            </p>

            <h2>2. Who may use the Tool</h2>
            <p>
                Only members of the Arcani Content Factory team who have been given access may use the Tool. Access may be removed at any time.
            </p>

            <h2>3. Acceptable use</h2>
            <ul>
                <li>The Tool is used to create original fictional stories. Other creators&apos; videos may inspire formats only, never copied plots, scripts, names or footage.</li>
                <li>Content published with the Tool must follow YouTube&apos;s Community Guidelines and policies, including the disclosure of AI-generated content.</li>
                <li>The Tool must not be used to collect data about viewers or other users, or to send unsolicited messages.</li>
            </ul>

            <h2>4. Content ownership</h2>
            <p>
                Stories, scripts, images, videos and thumbnails produced for Untold Crimes &amp; Mysteries belong to Arcani Content Factory.
            </p>

            <h2>5. Privacy</h2>
            <p>
                How the Tool handles data is described in our <Link href="/arcani-content-factory/privacy-policy">Privacy Policy</Link>.
            </p>

            <h2>6. No warranty</h2>
            <p>
                The Tool is provided as is for internal use. We may change, pause or stop it at any time.
            </p>

            <h2>7. Changes</h2>
            <p>If we change these terms, we will update this page and the date at the top.</p>

            <h2>8. Contact</h2>
            <p>
                Questions about these terms can be sent to <a href={`mailto:${ACF_EMAIL}`}>{ACF_EMAIL}</a>.
            </p>
        </AcfPage>
    )
}
