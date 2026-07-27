import { Tabs} from "expo-router";

const _layout = () => {
    return (
        <Tabs options={{}}>

            <Tabs.Screen name="(profile)/profile" options={{title:"Profile"}}/>
        </Tabs>
    );
}

export default _layout

