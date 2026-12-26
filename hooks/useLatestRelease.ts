import { useEffect, useState } from "react";

export function useLatestRelease(repo: string): string {
    const [latestVersion, setLatestVersion] = useState("x.y.z");

    useEffect(() => {
        fetch(`https://api.github.com/repos/Pedro-Pathing/${repo}/releases/latest`)
            .then(response => response.json())
            .then(data => {
                if (data.tag_name) setLatestVersion(data.tag_name.slice(1))})
            .catch(error => console.error(error));
    }, []);

    return latestVersion;
}