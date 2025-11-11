import { Component, ViewChild } from '@angular/core';
import { SecondaryButtonComponent } from "../../_components/secondary-button/secondary-button.component";
import { PrimaryButtonComponent } from "../../_components/primary-button/primary-button.component";
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Certificado } from '../../interface/certificado';
import { CertificadoService } from '../../_services/certificado.service';
import { v4 as uuidv4 } from 'uuid';
import { Router } from '@angular/router';

@Component({
  selector: 'app-certificado-form',
  imports: [SecondaryButtonComponent, PrimaryButtonComponent, FormsModule, CommonModule],
  templateUrl: './certificado-form.component.html',
  styleUrl: './certificado-form.component.css'
})
export class CertificadoFormComponent {

  constructor(private certificadoService: CertificadoService, private route: Router){}
  @ViewChild('form') form!: NgForm;

  certificado: Certificado = {
    id: '',
    atividades: [],
    nome: '',
    dtEmissao: ''
  }

  atividade: string = '';

  campoInvalido(control: NgModel){
    return control.invalid && control.touched;
  }

  formValido(){
    return this.certificado.atividades.length > 0 && this.certificado.nome.length > 0;
  }

  addAtividade(){
    this.certificado.atividades.push(this.atividade);
    this.atividade = '';
  }
  
  removeAtividade(){
    this.certificado.atividades.pop();
  }

  submit(){
    // this.certificado = {
    //   atividades: this.atividades,
    //   nome: this.nome
    // }
    this.certificado.id = uuidv4();
    this.certificado.dtEmissao = this.dtAtual();
    this.certificadoService.addCertificado(this.certificado);

    this.route.navigate(['/certificados', this.certificado.id]);
    // this.certificado = this.estadoInicial();
    // this.form.resetForm();
  }

  dtAtual(){
    const dataAtual = new Date();
    const dia = String(dataAtual.getDate()).padStart(2, '0');
    const mes = String(dataAtual.getMonth() + 1).padStart(2, '0');
    const ano = dataAtual.getFullYear();

    const dataFormatada = `${dia}/${mes}/${ano}`;
    return dataFormatada;
    
  }

  estadoInicial(){
    return {
      id: '',
      atividades: [],
      nome: '',
      dtEmissao: ''
    };
  }
  
}
