export class President {
    constructor({id='',ordinal='',name='', photo = '',
                    yearsInOffice='', vicePresidents=[]})
    {
    this.id = id;
    this.ordinal = ordinal;
    this.name = name;
    this.photo = photo;
    this.yearsInOffice = yearsInOffice;
    this.vicePresidents = vicePresidents;
    }
}