import * as React from 'react';
import { Colors } from '../../../util/Colors';
import { Icon } from '../../essentials/icon/Icon';
import { View } from '../../essentials/view/View';
import { TextFormat } from '../textFormat/TextFormat';
import * as sc from './Timer.sc';

type TimerProps = {
    startingTime: string;
}

const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;

export const Timer: React.FunctionComponent<TimerProps> = ({startingTime}) => {
    const parsedStartingDate = React.useMemo(() => Date.parse(startingTime), [startingTime]);
    const [time, setTime] = React.useState(Date.now() - parsedStartingDate);

    

    React.useEffect(() => {
        const interval = setInterval(
            () => setTime(Date.now() - parsedStartingDate),
            1000,
        );

        return () => clearInterval(interval);
    }, [parsedStartingDate]);



    return (
        <sc.StyledView>
            <sc.StyledIcon type='clockLila300' size="xs"/>
            {Object.entries({
                Hours: (time / HOUR) % 24,
                Minutes: (time / MINUTE) % 60,
                Seconds: (time / SECOND) % 60,
            }).map(([label, value]) => (
                <View key={label}>
                    <TextFormat type='inputLabel' customColor={Colors["Lila500"]}>
                        {`${Math.floor(value)}`.padStart(2, "0")}{label == "Hours" && ":"}{label == "Minutes" && ":"}
                    </TextFormat>
                </View>
            ))}
        </sc.StyledView>
    )
}
