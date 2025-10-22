import {Writer} from './Writer';
import {Reader} from './Reader';
import {Entity, EntityProps} from '../Entity';

export type BaseRepository<T extends Entity<EntityProps>> = Writer<T> &
    Reader<T>;
