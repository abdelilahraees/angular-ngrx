import {createFeatureSelector} from '@ngrx/store';

export const counterSelect  =createFeatureSelector<number>("counter")
