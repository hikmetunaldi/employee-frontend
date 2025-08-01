import { useEffect, useState } from 'react';
import { getAllDepartments } from '../services/departmentService';
import type { Department } from '../types/Department';

interface Props {
    value: number | null;
    onChange: (value: number) => void;
}

const DepartmentSelect = ({ value, onChange }: Props) => {
    const [departments, setDepartments] = useState<Department[]>([]);

    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const allDepartments = await getAllDepartments();
                setDepartments(allDepartments);
            } catch (error) {
                console.error('Departmanlar yüklenemedi', error);
            }
        };

        fetchDepartments();
    }, []);

    return (
        <select
            value={value ?? ''}
            onChange={(e) => onChange(Number(e.target.value))}
            style={{
                padding: '0.5rem',
                height: '40px',
                borderRadius: '6px',
                border: '1px solid #ccc',
                fontSize: '1rem',
                width: '100%',
            }}
        >
            <option value="">Departman seçin</option>
            {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                    {dept.name}
                </option>
            ))}
        </select>
    );
};

export default DepartmentSelect;
