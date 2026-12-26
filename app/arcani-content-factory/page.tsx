import Link from "next/link"
import { AcfPage, ACF_EMAIL } from "@/components/arcani/acf-page"

export const metadata = {
    title: "Arcani Content Factory",
    description: "Arcani Content Factory is an AI-powered content studio that produces original fictional crime and mystery stories for the YouTube channel Untold Crimes & Mysteries.",
}

export default function ArcaniContentFactoryPage() {
    return (
        <AcfPage title="About Arcani Content Factory">
            <p>
                Arcani Content Factory is an AI-powered content studio and a subsidiary of Arcani Digital Labs.
                We produce original fictional crime and mystery stories for our YouTube channel,{" "}
                <a href="https://www.youtube.com/@UntoldCrimesTV" target="_blank" rel="noopener noreferrer">Untold Crimes &amp; Mysteries</a>.
                Every story, character and place on the channel is invented.
            </p>

            <h2>Our internal production tool</h2>
            <p>
                We run a private, internal production tool on our own server. It is used only by the Arcani Content Factory team
                and is not offered to the public. With the permission of our own Google account, the tool:
            </p>
            <ul>
                <li>reads public statistics of recent videos in the crime and mystery genre through the YouTube Data API, to see which story formats are popular;</li>
                <li>turns those patterns into ideas for new, original stories;</li>
                <li>sends a weekly ideas email from our own Gmail address to members of our team, and reads the episode scripts our team emails to that address;</li>
                <li>prepares our own videos, titles, descriptions and thumbnails, and will upload them to our own YouTube channel.</li>
            </ul>
            <p>
                You can read how we handle data in our <Link href="/arcani-content-factory/privacy-policy">Privacy Policy</Link> and
                the rules for using the tool in our <Link href="/arcani-content-factory/terms">Terms of Service</Link>.
            </p>

            <h2>Contact</h2>
            <p>
                For any question, write to <a href={`mailto:${ACF_EMAIL}`}>{ACF_EMAIL}</a>.
            </p>
        </AcfPage>
    )
}
