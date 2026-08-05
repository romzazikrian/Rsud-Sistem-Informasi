import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const appointments = [
  {
    nama: "Budi Santoso",
    dokter: "dr. Andi",
    jam: "08:00",
    status: "Menunggu",
  },
  {
    nama: "Siti Aminah",
    dokter: "dr. Rina",
    jam: "09:30",
    status: "Diterima",
  },
  {
    nama: "Ahmad Fauzi",
    dokter: "dr. Dimas",
    jam: "10:15",
    status: "Selesai",
  },
];

export default function AppointmentTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Appointment Hari Ini</CardTitle>
      </CardHeader>

      <CardContent>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Pasien</th>
              <th className="text-left">Dokter</th>
              <th>Jam</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="py-3">{item.nama}</td>
                <td>{item.dokter}</td>
                <td>{item.jam}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}