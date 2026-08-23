import { Card, CardContent, Tabs } from "@heroui/react"
import { useState } from "react"
import { Login } from "../../features/user/login"
import { Register } from "../../features/user/register"

export const Auth = () => {
  const [selected, setSelected] = useState("login")
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="flex flex-col">
        <Card className="max-w-full w-[340px] h-[450px]">
          <CardContent className="overflow-hidden">
            <Tabs
              className="w-full"
              selectedKey={selected}
              onSelectionChange={key => setSelected(key as string)}
            >
              <Tabs.ListContainer>
                <Tabs.List aria-label="auth">
                  <Tabs.Tab id="login">
                    Вход
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="sign-up">
                    Регистрация
                    <Tabs.Indicator />
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs.ListContainer>

              <Tabs.Panel id="login">
                <Login setSelected={setSelected} />
              </Tabs.Panel>
              <Tabs.Panel id="sign-up">
                <Register setSelected={setSelected}></Register>
              </Tabs.Panel>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
