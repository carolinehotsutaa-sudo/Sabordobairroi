import BusinessCard from '../BusinessCard';
import morameyImage from '@assets/image_1762611886418.png';

export default function BusinessCardExample() {
  return (
    <div className="p-8 max-w-md">
      <BusinessCard
        id="1"
        name="Restaurante Moramey"
        category="Restaurante"
        image={morameyImage}
        address="Av. da Barreira Grande, 1844 - Vila Bancária, São Paulo"
        phone="(11) 91148-8005"
        hours={[
          { day: "Segunda a Sexta", time: "10:00 - 15:00" },
          { day: "Sábado", time: "10:00 - 15:00" },
          { day: "Domingo", time: "Fechado" }
        ]}
      />
    </div>
  );
}
