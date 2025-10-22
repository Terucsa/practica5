import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import './App.css'

const clienteSchema = z.object({
    primer_nombre: z.string()
        .min(4, 'El primer nombre debe tener al menos 2 caracteres')
        .max(50, 'El primer nombre no puede tener más de 50 caracteres'),

    segundo_nombre: z.string()
        .max(50, 'El segundo nombre no puede tener más de 50 caracteres')
        .optional()
        .or(z.literal('')),

    primer_apellido: z.string()
        .min(4, 'El primer apellido debe tener al menos 2 caracteres')
        .max(50, 'El primer apellido no puede tener más de 50 caracteres'),

    segundo_apellido: z.string()
        .max(50, 'El segundo apellido no puede tener más de 50 caracteres')
        .optional()
        .or(z.literal('')),

    correo: z.string()
        .email('Debe ser un email válido')
        .min(1, 'El email es requerido'),

    telefono: z.string()
        .min(7, 'El teléfono debe tener al menos 7 dígitos')
        .max(15, 'El teléfono no puede tener más de 15 dígitos')
        .regex(/^[0-9+\-\s()]+$/, 'Formato de teléfono no válido'),

    direccion: z.string()
        .min(5, 'La dirección debe tener al menos 5 caracteres')
        .max(200, 'La dirección no puede tener más de 200 caracteres')
});

function App() {
    const [dataClientes, setDataClientes] = useState([]);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm({
        resolver: zodResolver(clienteSchema)
    });

    const onSubmit = (data) => {
        setDataClientes(prevClientes => [...prevClientes, data]);
        reset();
    };

    return (
        <>
            <div className="card w-full max-w-2xl shadow-2xl bg-base-100">
                <div className="card-body">
                    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold pb-3">Primer Nombre</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Ingrese el primer nombre"
                                    className={`input ${errors.primer_nombre ? 'input-error' : ''}`}
                                    {...register('primer_nombre')}
                                />
                                {errors.primer_nombre && (
                                    <span className="text-error text-sm mt-1">{errors.primer_nombre.message}</span>
                                )}
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold pb-3">Segundo Nombre</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Ingrese el segundo nombre"
                                    className={`input ${errors.segundo_nombre ? 'input-error' : ''}`}
                                    {...register('segundo_nombre')}
                                />
                                {errors.segundo_nombre && (
                                    <span className="text-error text-sm mt-1">{errors.segundo_nombre.message}</span>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold pb-3">Primer Apellido</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Ingrese el primer apellido"
                                    className={`input ${errors.primer_apellido ? 'input-error' : ''}`}
                                    {...register('primer_apellido')}
                                />
                                {errors.primer_apellido && (
                                    <span className="text-error text-sm mt-1">{errors.primer_apellido.message}</span>
                                )}
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold pb-3">Segundo Apellido</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Ingrese el segundo apellido"
                                    className={`input ${errors.segundo_apellido ? 'input-error' : ''}`}
                                    {...register('segundo_apellido')}
                                />
                                {errors.segundo_apellido && (
                                    <span className="text-error text-sm mt-1">{errors.segundo_apellido.message}</span>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold pb-3">Email</span>
                                </label>
                                <input
                                    type="email"
                                    placeholder="ejemplo@correo.com"
                                    className={`input ${errors.correo ? 'input-error' : ''}`}
                                    {...register('correo')}
                                />
                                {errors.correo && (
                                    <span className="text-error text-sm mt-1">{errors.correo.message}</span>
                                )}
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold pb-3">Teléfono</span>
                                </label>
                                <input
                                    type="tel"
                                    placeholder="Número de teléfono"
                                    className={`input ${errors.telefono ? 'input-error' : ''}`}
                                    {...register('telefono')}
                                />
                                {errors.telefono && (
                                    <span className="text-error text-sm mt-1">{errors.telefono.message}</span>
                                )}
                            </div>
                        </div>

                        <div className="form-control flex flex-col">
                            <label className="label">
                                <span className="label-text font-semibold pb-3">Dirección</span>
                            </label>
                            <textarea
                                className={`textarea h-24 ${errors.direccion ? 'textarea-error' : ''}`}
                                placeholder="Dirección completa del cliente"
                                {...register('direccion')}
                            ></textarea>
                            {errors.direccion && (
                                <span className="text-error text-sm mt-1">{errors.direccion.message}</span>
                            )}
                        </div>

                        <div className="card-actions justify-center mt-8">
                            <button type="submit" className="btn btn-primary btn-wide cursor-pointer">
                                Guardar Cliente
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="overflow-x-auto mt-8">
                <table className="table table-zebra w-full">
                    <thead>
                    <tr>
                        <th>Primer Nombre</th>
                        <th>Segundo Nombre</th>
                        <th>Primer Apellido</th>
                        <th>Segundo Apellido</th>
                        <th>Email</th>
                        <th>Teléfono</th>
                        <th>Dirección</th>
                    </tr>
                    </thead>
                    <tbody>
                    {dataClientes.map((cliente, index) => (
                        <tr key={index}>
                            <td>{cliente.primer_nombre}</td>
                            <td>{cliente.segundo_nombre}</td>
                            <td>{cliente.primer_apellido}</td>
                            <td>{cliente.segundo_apellido}</td>
                            <td>{cliente.correo}</td>
                            <td>{cliente.telefono}</td>
                            <td>{cliente.direccion}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default App