import {reactive} from 'vue'
import {PresidentApi} from "../infrastructure/president-api.js";
import {PresidentAssembler} from "../infrastructure/president.assembler.js";

const presidentApi = new PresidentApi()

export const presidentStore = reactive({
    presidents: [],
    errors: [],
    loadPresidents() {
        this.errors = []
        presidentApi.getPresidents()
            .then(response => {
                this.presidents = PresidentAssembler.toEntitiesFromResponse(response)
            }).catch(error => {
            this.errors.push(error)
            this.presidents = []
        })
    }
})

