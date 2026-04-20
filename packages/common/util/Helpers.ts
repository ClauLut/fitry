import { Days, WorkoutData } from "./Types";
import i18next from '@monorepo/common/i18n/i18n'
import { ReactNode } from "react";

export const dayOfWeekAsString = (dayIndex: number) => {
    return i18next.t(Days[dayIndex].short) || '';
}

function getDateObject(date: Date) {
    return {
        day: date.getDate(),
        month: date.getMonth(),
        year: date.getFullYear(),
    }
}

const getYesterday = () => {
    const todayDate = new Date()
    return new Date(todayDate.setDate(todayDate.getDate() - 1));
}

const datesAreOnSameDay = (first: Date, second: Date) =>
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate();

export const getDateLabel = (date: Date) => {
    const today = new Date();
    const yesterday = getYesterday();
    if(datesAreOnSameDay(today, date)) {
        return "Today";
    } else if(datesAreOnSameDay(yesterday, date)) {
        return "Yesterday"
    } else {
        return date.toLocaleDateString();
    }
}

export const groupBy = (array: Array<any>, key: string) => {
    return array.reduce(function (rv: any, x: any) {
      (rv[x[key]] = rv[x[key]] || []).push(x);
      return rv;
    }, {});
  };

export const blobToBase64 = (blob: Blob): Promise<string | ArrayBuffer | null> => {
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    return new Promise(resolve => {
        reader.onloadend = () => {
            resolve(reader.result);
        };
    });
};

export function base64toFile(dataUrl: string, filename: string) {
 
    var arr = dataUrl.split(',');
    const matchArr = arr[0].match(/:(.*?);/);
    if(matchArr != null) {
        var mime = matchArr[1],
        bstr = atob(arr[1]), 
        n = bstr.length, 
        u8arr = new Uint8Array(n);
            
        while(n--){
            u8arr[n] = bstr.charCodeAt(n);
        }
        return new File([u8arr], filename, {type:mime});
        
    } else {
        return undefined;
    }
}


export const sortByIndex = (a: WorkoutData, b: WorkoutData) => {
    if (a.workout_index != null && b.workout_index != null) {
      return a.workout_index - b.workout_index;
    } else {
      return -1;
    }
  };
  

export function hasWhiteSpace(s: string) {
    return /\s/g.test(s);
}

export function isInViewport(element: HTMLElement) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}