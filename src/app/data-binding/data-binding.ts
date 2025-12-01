import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  message = "Data Binding Demonstration"
  imageUrl = "lookalike.jpg";
  w=1000;
  h=500;
  altText = 'Ed';
  textColor = 'blue';
  isHighlighted = true;
  yourName='';
  count = 0;
  increment(){
    this.count++;
  }
  decrement(){
    this.count--;
  }

  Studentname='ED CLARENCE CASTILLO';
  score=95;
  imageUrl2="images2.jpg";
  isdisabled=true;
  colspanValue=3;
  ispassing=true;
  boxcolor="Purple";
  boxsize="150px";
}
