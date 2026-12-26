import Link from "next/link"
import { AcfPage, ACF_EMAIL, ACF_UPDATED } from "@/components/arcani/acf-page"

export const metadata = {
    title: "Privacy Policy | Arcani Content Factory",
    description: "How the Arcani Content Factory production tool uses YouTube API Services and Google user data.",
}

export default function ArcaniPrivacyPolicyPage() {
    return (
        <AcfPage title="Privacy Policy" subtitle={`Last updated: ${ACF_UPDATED}`}>
            <p>
                This Privacy Policy explains how Arcani Content Factory (&quot;we&quot;, &quot;us&quot;), a subsidiary of Arcani Digital Labs,
                handles information in its internal production tool (&quot;the Tool&quot;). The Tool is used only by the Arcani Content Factory
                team to run our YouTube channel, <a href="https://www.youtube.com/@UntoldCrimesTV" target="_blank" rel="noopener noreferrer">Untold Crimes &amp; Mysteries</a>.
                It is not offered to the public.
            </p>

            <h2>1. YouTube API Services</h2>
            <p>
                The Tool uses YouTube API Services. By using the Tool, you also agree to be bound by Google&apos;s privacy policy, which you can read
                at <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a>,
                and the <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a>.
            </p>

            <h2>2. Information the Tool accesses</h2>
            <ul>
                <li>
                    <strong>Public YouTube data:</strong> titles, descriptions, publish dates, durations, view counts and channel statistics of public
                    videos and channels, retrieved through the YouTube Data API.
                </li>
                <li>
                    <strong>Our own YouTube channel:</strong> the channel name, ID and statistics of the channel we own, and, when we publish,
                    the videos, titles, descriptions and thumbnails we upload to it.
                </li>
                <li>
                    <strong>Our own Gmail account:</strong> the Tool sends emails to members of our team. It reads only the emails that team
                    members send to our address with &quot;SCRIPT&quot; in the subject, to take in their episode scripts. It does not read, analyse
                    or store any other email in our inbox.
                </li>
            </ul>
            <p>The Tool does not access the accounts or personal data of YouTube viewers or any other Google users.</p>

            <h2>3. How we use the information</h2>
            <ul>
                <li>to see which kinds of crime and mystery stories are popular, so we can write original stories of our own;</li>
                <li>to send our team a weekly email with story ideas, and to receive our team&apos;s episode scripts so characters and places stay consistent across our videos;</li>
                <li>to publish and manage videos on our own YouTube channel.</li>
            </ul>
            <p>We do not sell any information, use it for advertising, or build profiles of people.</p>

            <h2>4. Storage, retention and deletion</h2>
            <p>
                The Tool runs on our own private server. Google sign-in tokens are stored encrypted on that server and are used only by the Tool.
                Data retrieved from YouTube API Services is kept only as long as needed to produce our ideas and is deleted or refreshed within
                30 days. Ideas we write and videos we create are our own content and are kept as part of our work.
            </p>

            <h2>5. Sharing</h2>
            <p>
                Public video titles and statistics may be sent to our AI writing provider (OpenAI) only to generate story ideas. Apart from that,
                information is shared only with members of the Arcani Content Factory team. We do not share Google user data with anyone else,
                except where the law requires it.
            </p>

            <h2>6. Cookies and devices</h2>
            <p>
                The Tool does not place cookies or similar technologies on any user&apos;s device, and it does not collect device information.
            </p>

            <h2>7. Limited use of Google user data</h2>
            <p>
                The Tool&apos;s use and transfer of information received from Google APIs adheres to the{" "}
                <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>,
                including the Limited Use requirements.
            </p>

            <h2>8. Revoking access</h2>
            <p>
                The owner of a Google account connected to the Tool can remove the Tool&apos;s access at any time through the Google security settings
                page at <a href="https://security.google.com/settings/security/permissions" target="_blank" rel="noopener noreferrer">https://security.google.com/settings/security/permissions</a>.
                Once access is removed, we delete the related sign-in tokens from our server.
            </p>

            <h2>9. Changes to this policy</h2>
            <p>If we change this policy, we will update this page and the date at the top.</p>

            <h2>10. Contact</h2>
            <p>
                Questions about this policy can be sent to <a href={`mailto:${ACF_EMAIL}`}>{ACF_EMAIL}</a>. See also our{" "}
                <Link href="/arcani-content-factory/terms">Terms of Service</Link>.
            </p>
        </AcfPage>
    )
}
