import { Button } from "./button";

import {
  Card,
  CardTitle,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "./card";
import { Label } from "./label";
import { Input } from "./input";

export function LoginForm() {
  return (
    <Card className="p-4 mt-8">
      <CardTitle>Login</CardTitle>
      <CardDescription>
        Enter your credentials to access the application.
      </CardDescription>
      <CardContent>
        <Label className="mb-2">Email</Label>
        <Input type="email" />
        <Label className="mt-2 mb-2">Password</Label>
        <Input type="password" />
      </CardContent>
      <CardAction>
        <Button>Login</Button>
      </CardAction>
    </Card>
  );
}
