export class Account {

  constructor(_id = '', document = 0, name = '', email = '', phone = '', address = '', role = '') {
    this._id = _id;
    this.document = document;
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.address = address;
    this.role = role
  }

  _id: string;
  document: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: string;
}
