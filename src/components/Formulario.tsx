import React, { useRef } from 'react';
import {
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonInput,
    IonItem,
} from '@ionic/react';

const Formulario: React.FC = () => {
    const nombreRef = useRef<HTMLIonInputElement>(null);
    const cedulaRef = useRef<HTMLIonInputElement>(null);

    const mostrarDatos = () => {
        const nombre = nombreRef.current?.value;
        const cedula = cedulaRef.current?.value;

        console.log("Nombre:", nombre);
        console.log("Cédula:", cedula);

        // Opcional: Mostrar una alerta o realizar otra acción
        alert(`Nombre: ${nombre}\nCédula: ${cedula}`);
    };

    return (
        <IonCard>
            <IonCardHeader>
                <IonCardTitle>Registro de Usuario</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
                <IonItem>
                    {/* IonInput legacy syntax often uses label directly or IonLabel depending on version. 
              V8 prefers standard HTML structure or specific props. 
              Using labelPlacement="stacked" and label prop is modern standard for IonInput v7+ */}
                    <IonInput
                        label="Nombre"
                        labelPlacement="stacked"
                        ref={nombreRef}
                        placeholder="Ingrese su nombre"
                        type="text"
                    ></IonInput>
                </IonItem>
                <IonItem>
                    <IonInput
                        label="Cédula"
                        labelPlacement="stacked"
                        ref={cedulaRef}
                        placeholder="Ingrese su cédula"
                        type="number"
                    ></IonInput>
                </IonItem>
                <div className="ion-margin-top">
                    <IonButton expand="block" onClick={mostrarDatos}>
                        Obtener Valores
                    </IonButton>
                </div>
            </IonCardContent>
        </IonCard>
    );
};

export default Formulario;
