import { defineComponent } from "vue";

export default defineComponent({
    name: "MyComponent",
    props: {
        msg: String
    },
    setup(props) {

        return () => (

            <div class="container">
                <h1>{props.msg}</h1>
                <input vModel={props.msg} />

            </div>

        );

    }
})