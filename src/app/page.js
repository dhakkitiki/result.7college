import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#f5f6fa] flex justify-center py-10 px-4">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-3xl p-8">
        {/* ===== HEADER ===== */}
        <div className="flex items-center justify-between border-b border-gray-300 pb-4 mb-6">
          <div className="flex  mx-auto items-center gap-3">
            <Image
              src="/logo.png"
              alt="Logo"
              width={42}
              height={42}
              className="object-contain"
            />
            <div>
              <h2 className="text-[#0b2c73] font-semibold text-[15px] leading-tight">
                Result Archive
              </h2>
              <p className="text-[13px] text-gray-600">
                Affiliated 7Colleges, University of Dhaka
              </p>
            </div>
          </div>
        </div>

        {/* ===== TITLE ===== */}
        <div className="flex justify-around text-center mb-5">
          <div>
            <h1 className="text-[#143D80] text-lg font-semibold">
              Honours 4th Year 2023
            </h1>
            <p className="text-[14px] text-gray-700 mt-1">
              Department of Zoology <br />
              Govt. Titumir College (6423)
            </p>
          </div>
          <Image
            src="/new_qr.jpg"
            alt="QR"
            width={80}
            height={80}
            className="object-contain"
          />
        </div>

        {/* ===== STUDENT INFO ===== */}
        <div className="border border-gray-300 rounded-md p-4 relative mb-6">
          <div className="grid grid-cols-2 text-[14px] text-gray-800 gap-y-1">
            <p>
              <span className="font-semibold">Student Name :</span> Sayed Md Easin
            </p>
            <p>
              <span className="font-semibold">Exam Roll :</span> 77702
            </p>
            <p>
              <span className="font-semibold">Registration No. :</span>{" "}
              19201070057
            </p>
            <p>
              <span className="font-semibold">Session :</span> 2019-20
            </p>
            <p>
              <span className="font-semibold">1st Year GPA :</span> 2.82
            </p>
            <p>
              <span className="font-semibold">Subject :</span> Zoology
            </p>
            <p>
              <span className="font-semibold">2nd Year GPA :</span> 3.29
            </p>
            <p>
              <span className="font-semibold">Exam Year :</span> 2023
            </p>
            <p>
              <span className="font-semibold">3rd Year GPA :</span> 3.28
            </p>
            <p>
              <span className="font-semibold">Held In :</span> November 2024
            </p>
            <p>
              <span className="font-semibold">4th Year GPA :</span> 3.39
            </p>
            <p>
              <span className="font-semibold">Exam Type :</span> Regular
            </p>
            <p>
              <span className="font-semibold">Final CGPA :</span> 3.22
            </p>
            <p>
              <span className="font-semibold">Result Status :</span> Passed
            </p>
          </div>
        </div>

        {/* ===== TABLE ===== */}
        <div className="overflow-x-auto">
          <table className="w-full text-[14px] border border-gray-300">
            <thead className="bg-gray-100 text-gray-800">
              <tr>
                <th className="border border-gray-300 px-3 py-2 text-left font-semibold">
                  COURSE CODE
                </th>
                <th className="border border-gray-300 px-3 py-2 text-left font-semibold">
                  COURSE TITLE
                </th>
                <th className="border border-gray-300 px-3 py-2 text-center font-semibold">
                  CREDIT
                </th>
                <th className="border border-gray-300 px-3 py-2 text-center font-semibold">
                  LETTER GRADE
                </th>
                <th className="border border-gray-300 px-3 py-2 text-center font-semibold">
                  GRADE POINT
                </th>
              </tr>
            </thead>
            <tbody className="text-gray-800">
              {[
                ["ACZ401", "Applied and Economic Zoology", 4, "B+", 3.25],
                ["ACZ402", "Microbiology and Radiant Biology", 4, "A-", 3.5],
                ["ACZ403", "Parasitology", 4, "A-", 3.5],
                ["ACZ404", "Entomology", 4, "A-", 3.5],
                ["ACZ405", "Fishery Science and Limnology", 4, "B-", 2.75],
                [
                  "ACZ406",
                  "Wildlife Biology, Management and Conservation",
                  4,
                  "B",
                  3.0,
                ],
                [
                  "ACZ407",
                  "Biostatistics and Research Methodology",
                  4,
                  "A-",
                  3.5,
                ],
                [
                  "ACZ408",
                  "Genetic Engineering and Biotechnology",
                  4,
                  "A-",
                  3.5,
                ],
                ["ACZ409", "Zoology Practical", 6, "A+", 4.0],
                ["ACZ410", "Viva-voce", 2, "B-", 2.75],
              ].map(([code, title, credit, grade, point]) => (
                <tr key={code} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-3 py-2">{code}</td>
                  <td className="border border-gray-300 px-3 py-2">{title}</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">
                    {credit}
                  </td>
                  <td className="border border-gray-300 px-3 py-2 text-center">
                    {grade}
                  </td>
                  <td className="border border-gray-300 px-3 py-2 text-center">
                    {point}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ===== FOOTER ===== */}
        <div className="text-[14px] text-gray-800 mt-6">
          <p>Result Publication Date: 21-04-25</p>
          <p className="text-gray-600 mt-1">Printed on: 04/11/2025, 22:38:57</p>
        </div>
      </div>
    </div>
  );
}
