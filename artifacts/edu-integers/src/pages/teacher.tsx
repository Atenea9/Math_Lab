import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";
import { useGetResults, useGetStatsSummary, useGetStudents } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LogOut, Users, BarChart3, AlertCircle, BookOpen, UserCheck } from "lucide-react";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function TeacherDashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!user) {
      setLocation("/");
    } else if (user.role !== "profesor") {
      setLocation("/student");
    }
  }, [user, setLocation]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-secondary text-white rounded-xl flex items-center justify-center font-bold">
              <BookOpen size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-800">Panel del Profesor</h1>
          </div>
          <Button variant="ghost" size="sm" onClick={logout} className="text-slate-500 hover:text-slate-800">
            <LogOut className="w-4 h-4 mr-2" /> Salir
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8 space-y-8">
        <DashboardStats />
        <EvaluationResultsTable />
        <RegisteredStudentsTable />
      </main>
    </div>
  );
}

function DashboardStats() {
  const { data: stats, isLoading } = useGetStatsSummary();

  if (isLoading) {
    return (
      <div className="grid sm:grid-cols-3 gap-4">
        {[1, 2, 3].map(i => <Skeleton key={i} className="h-32 rounded-2xl" />)}
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="grid sm:grid-cols-3 gap-4">
      <Card className="rounded-2xl border-none shadow-md bg-white">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
            <Users size={28} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total Evaluaciones</p>
            <p className="text-3xl font-extrabold text-slate-800">{stats.total_students}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-none shadow-md bg-white">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
            <BarChart3 size={28} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Promedio General</p>
            <p className="text-3xl font-extrabold text-slate-800">{stats.average_score.toFixed(1)}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-none shadow-md bg-white">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
            <AlertCircle size={28} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Temas a Reforzar</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {stats.top_failing_topics.length > 0 ? (
                stats.top_failing_topics.slice(0, 2).map(t => (
                  <Badge variant="secondary" key={t} className="bg-red-50 text-red-600 hover:bg-red-100">{t}</Badge>
                ))
              ) : (
                <span className="text-sm font-medium text-slate-400">Ninguno</span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function EvaluationResultsTable() {
  const { data: results, isLoading } = useGetResults({ mode: "evaluation" });

  return (
    <Card className="rounded-2xl border-none shadow-md bg-white overflow-hidden">
      <CardHeader className="border-b bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-slate-800 text-white flex items-center justify-center">
            <BarChart3 size={18} />
          </div>
          <CardTitle className="text-xl font-bold text-slate-800">Resultados de Evaluación Final</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50 hover:bg-slate-50">
              <TableHead className="font-bold text-slate-600">Estudiante</TableHead>
              <TableHead className="font-bold text-slate-600 text-center">Calificación</TableHead>
              <TableHead className="font-bold text-slate-600">Temas a Reforzar</TableHead>
              <TableHead className="font-bold text-slate-600 text-right">Fecha</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              [1, 2, 3].map(i => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-12 mx-auto" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-20 ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : results && results.length > 0 ? (
              results.map((res) => (
                <TableRow key={res.id}>
                  <TableCell className="font-bold text-slate-800">{res.student_name}</TableCell>
                  <TableCell className="text-center">
                    <Badge className={
                      res.score >= 90 ? "bg-green-500 hover:bg-green-600" :
                      res.score >= 60 ? "bg-blue-500 hover:bg-blue-600" :
                      "bg-red-500 hover:bg-red-600"
                    }>
                      {res.score}/100
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {res.topics_to_reinforce.map(t => (
                        <Badge variant="outline" key={t} className="text-xs">{t}</Badge>
                      ))}
                      {res.topics_to_reinforce.length === 0 && (
                        <span className="text-xs text-slate-400">Ninguno</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right text-slate-500 font-medium text-sm">
                    {format(new Date(res.submitted_at), "dd/MM/yyyy HH:mm")}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-10 text-slate-500 font-medium">
                  Aún no hay evaluaciones finales para mostrar.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function RegisteredStudentsTable() {
  const { data: students, isLoading } = useGetStudents();

  return (
    <Card className="rounded-2xl border-none shadow-md bg-white overflow-hidden">
      <CardHeader className="border-b bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
            <UserCheck size={18} />
          </div>
          <CardTitle className="text-xl font-bold text-slate-800">Estudiantes Registrados</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50 hover:bg-slate-50">
              <TableHead className="font-bold text-slate-600">#</TableHead>
              <TableHead className="font-bold text-slate-600">Nombre del Estudiante</TableHead>
              <TableHead className="font-bold text-slate-600 text-right">Última Actividad</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              [1, 2, 3].map(i => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-4 w-6" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-24 ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : students && students.length > 0 ? (
              students.map((student, index) => (
                <TableRow key={student.student_name}>
                  <TableCell className="text-slate-400 font-medium">{index + 1}</TableCell>
                  <TableCell className="font-bold text-slate-800 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-extrabold">
                      {student.student_name.charAt(0).toUpperCase()}
                    </div>
                    {student.student_name}
                  </TableCell>
                  <TableCell className="text-right text-slate-500 font-medium text-sm">
                    {format(new Date(student.last_activity), "dd/MM/yyyy HH:mm")}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center py-10 text-slate-500 font-medium">
                  Aún no hay estudiantes registrados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
