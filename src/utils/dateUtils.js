const computeRelativeDate = (date) => {
    let dateToMiliSecond = parseInt(date) * 1000;
    let nowTime = new Date().getTime();    
    let relativeTime = parseInt((nowTime - dateToMiliSecond) / 1000);

    if (relativeTime < 60) {
        return 'لحظاتی پیش'
    } else if (relativeTime < 60 * 60) {
        relativeTime = parseInt(relativeTime / 60);
        return new Intl.RelativeTimeFormat('fa').format(-relativeTime, "minute")
    } else if (relativeTime < 60 * 60 * 60) {
        relativeTime = parseInt(relativeTime / 60 / 60);
        return new Intl.RelativeTimeFormat('fa').format(-relativeTime, "hour")
    } else if (relativeTime < 60 * 60 * 60 * 24) {
        relativeTime = parseInt(relativeTime / 60 / 60 / 24);
        return new Intl.RelativeTimeFormat('fa').format(-relativeTime, "day")
    } else if (relativeTime < 60 * 60 * 60 * 24 * 7) {
        relativeTime = parseInt(relativeTime / 60 / 60 / 24 / 7);
        return new Intl.RelativeTimeFormat('fa').format(-relativeTime, "week")
    } else if (relativeTime < 60 * 60 * 60 * 24 * 30) {
        relativeTime = parseInt(relativeTime / 60 / 60 / 24 / 30);
        return new Intl.RelativeTimeFormat('fa').format(-relativeTime, "month")
    } else if (relativeTime < 60 * 60 * 60 * 24 * 30 * 12) {
        relativeTime = parseInt(relativeTime / 60 / 60 / 24 / 30 / 12);
        return new Intl.RelativeTimeFormat('fa').format(-relativeTime, "year")
    } else {
        return ''
    }
}

export default computeRelativeDate;
