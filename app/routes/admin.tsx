import AdminApp from "~/admin/AdminApp";

export const meta = () => [
  { title: "Editor do portfólio" },
  { name: "robots", content: "noindex, nofollow" },
];

export default function Admin() {
  return <AdminApp />;
}
