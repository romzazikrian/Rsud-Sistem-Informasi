import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const schedules = [
  {
    dokter: "dr. Andi",
    poli: "Poli Umum",
    jam: "08:00 - 12:00",
  },
  {
    dokter: "dr. Rina",
    poli: "Poli Anak",
    jam: "09:00 - 13:00",
  },
  {
    dokter: "dr. Dimas",
    poli: "Poli Mata",
    jam: "13:00 - 16:00",
  },
];

export default function DoctorSchedule() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Jadwal Dokter Hari Ini</CardTitle>
      </CardHeader>

      <CardContent>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Dokter</th>
              <th>Poli</th>
              <th>Jam</th>
            </tr>
          </thead>

          <tbody>
            {schedules.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="py-3">{item.dokter}</td>
                <td>{item.poli}</td>
                <td>{item.jam}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}