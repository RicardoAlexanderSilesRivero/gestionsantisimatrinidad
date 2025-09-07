
import TrimesterReportView from "@/components/features/automated-report-view";

type PageProps = {
    params: {
        trimestre: string;
    }
}

export default function TrimesterReportPage({ params }: PageProps) {
    const { trimestre } = params;

    if (trimestre !== '1' && trimestre !== '2' && trimestre !== '3') {
        // Or redirect to a 404 page
        return <div>Informe no encontrado</div>;
    }

    return <TrimesterReportView trimester={trimestre} />;
}
