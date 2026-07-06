import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export const Route = createFileRoute("/app/profile")({
  head: () => ({ meta: [{ title: "Profile · CardioVision" }] }),
  component: Profile,
});

function Profile() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
        <p className="text-sm text-muted-foreground">Manage your personal and professional information.</p>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Personal information</CardTitle></CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16"><AvatarFallback className="bg-primary text-primary-foreground text-lg">DR</AvatarFallback></Avatar>
            <div>
              <Button variant="outline" size="sm">Change photo</Button>
              <p className="mt-1 text-xs text-muted-foreground">JPG or PNG · Max 2MB</p>
            </div>
          </div>
          <Separator />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label>First name</Label><Input defaultValue="Elena" /></div>
            <div className="space-y-2"><Label>Last name</Label><Input defaultValue="Reyes" /></div>
            <div className="space-y-2"><Label>Email</Label><Input type="email" defaultValue="e.reyes@stmarys.org" /></div>
            <div className="space-y-2"><Label>Specialty</Label><Input defaultValue="Cardiology" /></div>
            <div className="space-y-2 sm:col-span-2"><Label>Institution</Label><Input defaultValue="St. Mary's Hospital" /></div>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => toast.success("Profile updated")}>Save changes</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">Security</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label>Current password</Label><Input type="password" /></div>
            <div className="space-y-2"><Label>New password</Label><Input type="password" /></div>
          </div>
          <div className="flex justify-end"><Button variant="outline">Update password</Button></div>
        </CardContent>
      </Card>
    </div>
  );
}
