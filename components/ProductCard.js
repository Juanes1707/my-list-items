import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

// Recibe un producto y una función. Por eso se puede reutilizar para toda la lista.
export default function ProductCard({ producto, onLike }) {
  return (
    <View style={styles.tarjeta}>
      <Image source={{ uri: producto.imagen }} style={styles.imagen} />

      <View style={styles.informacion}>
        <Text style={styles.nombre}>{producto.nombre}</Text>
        <Text style={styles.precio}>{producto.precio}</Text>
        <Text style={styles.likes}>Me gusta: {producto.likes}</Text>

        {/* Al tocar el botón se ejecuta la función enviada por ProductList. */}
        <Pressable style={styles.boton} onPress={onLike}>
          <Text style={styles.textoBoton}>Me gusta</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 2,
    flexDirection: 'row',
    marginBottom: 14,
    overflow: 'hidden',
  },
  imagen: {
    height: 145,
    width: 125,
  },
  informacion: {
    flex: 1,
    justifyContent: 'center',
    padding: 14,
  },
  nombre: {
    color: '#1F2933',
    fontSize: 18,
    fontWeight: 'bold',
  },
  precio: {
    color: '#1E7A46',
    fontSize: 16,
    marginTop: 5,
  },
  likes: {
    color: '#52616B',
    marginTop: 8,
  },
  boton: {
    alignItems: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 7,
    marginTop: 10,
    paddingVertical: 8,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
