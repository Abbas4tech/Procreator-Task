import { Component } from '@angular/core';
import { SearchBar } from '../../shared/search-bar/search-bar';
import { Stats } from '../../shared/stats/stats';
import { WhyChooseUs } from '../../shared/why-choose-us/why-choose-us';
import { ResidenceCard } from '../../shared/residence-card/residence-card';
import { TestimonialCard } from '../../shared/testimonial-card/testimonial-card';
import { Cta } from '../../shared/cta/cta';

@Component({
  selector: 'app-home',
  imports: [SearchBar, Stats, WhyChooseUs, ResidenceCard, TestimonialCard, Cta],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
