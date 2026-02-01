import { Component, signal } from '@angular/core';
import { Footer } from "../footer/footer";
import { HelloWorld } from '../../services/hello-world';

@Component({
  selector: 'app-home',
  imports: [Footer],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  name = signal("Eduardo");
  catUrl = "https://www.alleycat.org/wp-content/uploads/2019/03/FELV-cat.jpg";
  cont = signal(0);
  value = true;

  lista = ["Fernanda", "Eduardo", "Gabriel", "Ana"];

  constructor(private service: HelloWorld) {
    this.service.getHelloWorld().subscribe(
      (data) => {
				console.log(data);
			},
			(error) => {
				console.error('Erro ao obter dados sobre os gatos.', error);
			}
    );
  }

  clique() {
    this.cont.update(cont => cont+=1);
    this.name.set("Oi" + this.cont());
  }
}
