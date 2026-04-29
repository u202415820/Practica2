import {President} from "../domain/model/president.entity.js";

export class PresidentAssembler {
static toEntityFromResource(resource) {
    return new President ({
        id: resource.id,
        name: resource.name,
        ordinal: resource.ordinal,
        photo: resource.photo,
        yearsInOffice: resource.yearsInOffice,
        vicePresidents: resource.vicePresidents,
    })
}
static toEntitiesFromResponse(response) {
    return response.data.map(resource =>
    this.toEntityFromResource(resource))
}
}