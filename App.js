import React, { useRef } from 'react';
import { StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { BDT_HTML } from './bdt';

export default function App() {
  const web = useRef(null);

  async function onMessage(e) {
    const msg = JSON.parse(e.nativeEvent.data);
    if (msg.type === 'pdf') {
      const uri = FileSystem.cacheDirectory + msg.nome;
      await FileSystem.writeAsStringAsync(uri, msg.base64, {
        encoding: FileSystem.EncodingType.Base64,
      });
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        UTI: 'com.adobe.pdf',
        dialogTitle: 'Salvar ou imprimir',
      });
    }
  }

  return (
    <>
      <StatusBar barStyle="light-content" />
      <WebView
        ref={web}
        source={{ html: BDT_HTML, baseUrl: 'https://localhost' }}
        originWhitelist={['*']}
        javaScriptEnabled
        domStorageEnabled
        onMessage={onMessage}
        style={{ flex: 1, marginTop: 30 }}
      />
    </>
  );
}
