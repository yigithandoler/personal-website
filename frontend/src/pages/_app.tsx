import { CoderProvider } from "@/context/CoderContext";
import "@/styles/globals.css";
import { NextUIProvider } from "@nextui-org/react";
import type { AppProps } from "next/app";
import Layout from "@/components/layout/Layout";
import { PowerProvider } from "@/context/PowerContext";
import { IdeProvider } from "@/context/IdeContext";
import { ProjectsProvider } from '@/context/ProjectsContext';
import { GoogleAnalytics } from "@next/third-parties/google";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ProjectsProvider>
      <Layout>
        <PowerProvider>
          <IdeProvider>
            <CoderProvider>
              <NextUIProvider>
                <Component {...pageProps} />
                <GoogleAnalytics gaId="G-5GJTQC7C3H" />
              </NextUIProvider>
            </CoderProvider>
          </IdeProvider>
        </PowerProvider>
      </Layout>
    </ProjectsProvider>
  );
}
