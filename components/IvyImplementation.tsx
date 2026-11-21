'use client';
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { useLatestRelease } from "@/hooks/useLatestRelease";

export default function IvyImplementation() {
    const latestIvyVersion = useLatestRelease("Ivy");

    return (
        <DynamicCodeBlock 
            lang="groovy"
            code={`implementation 'com.pedropathing.ivy:pedro:${latestIvyVersion}'`}
        />
    )
}