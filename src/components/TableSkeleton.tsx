
import { Skeleton } from 'primereact/skeleton';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { formFields } from '../config/formFields';

export const TableSkeleton = () => {
    const items = Array.from({ length: 15 }, (_, i) => ({ id: i }));

    return (
        <DataTable value={items} className="p-datatable-striped">
            {formFields.map((field) => (
                <Column key={field.name} header={field.label} body={<Skeleton />} />
            ))}
            <Column header="Actions" body={<Skeleton width="8rem" />} />
        </DataTable>
    );
};
