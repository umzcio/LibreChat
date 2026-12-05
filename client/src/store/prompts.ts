import { atom } from 'jotai';
import { createStorageAtom } from '~/store/jotai-utils';

const promptsName = atom<string>('');
promptsName.debugLabel = 'promptsName';

const promptsPageNumber = atom<number>(1);
promptsPageNumber.debugLabel = 'promptsPageNumber';

const promptsPageSize = atom<number>(10);
promptsPageSize.debugLabel = 'promptsPageSize';

const autoSendPrompts = createStorageAtom('autoSendPrompts', true);
autoSendPrompts.debugLabel = 'autoSendPrompts';

const alwaysMakeProd = createStorageAtom('alwaysMakeProd', true);
alwaysMakeProd.debugLabel = 'alwaysMakeProd';

export default {
  promptsName,
  promptsPageNumber,
  promptsPageSize,
  autoSendPrompts,
  alwaysMakeProd,
};
