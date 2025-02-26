import { supabase } from "../lib/supabase";

export const getUserData = async (userId) => {
  if (!userId) {
    console.error('User ID is required');
    return { success: false, msg: 'User ID is required' };
  }

  try {
    const { data, error } = await supabase
      .from('users')
      .select()
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Error fetching user data:', error);
      return { success: false, msg: `Failed to fetch user data: ${error.message}` };
    }
    return { success: true, data };
  } catch (error) {
    console.log('got error user service ', error);
    return { success: false, msg: `Unexpected error: ${error.message}` };
  }
};

export const updateUser = async (userId, data) => {
  if (!userId) {
    console.error('User ID is required');
    return { success: false, msg: 'User ID is required' };
  }

  try {
    const { data: updatedData, error } = await supabase
      .from('users')
      .update(data)
      .eq('id', userId)
      .select(); // Captura los datos actualizados

    if (error) {
      return { success: false, msg: error?.message };
    }
    return { success: true, data: updatedData };
  } catch (error) {
    console.log('got error user service ', error);
    return { success: false, msg: error.message };
  }
};

export const fetchContacts = async (userId) => {
  if (!userId) {
    console.error('User ID is required');
    return [];
  }

  try {
    const { data, error } = await supabase
      .from('users')
      .select('id, name, image')
      .neq('id', userId) // Excluir al usuario autenticado
      .limit(15); // Limitar a 15 usuarios

    if (error) {
      console.error('Error fetching contacts:', error);
      return []; // Retorna un arreglo vacío en caso de error
    }

    return data;
  } catch (error) {
    console.error('Unexpected error fetching contacts:', error);
    return [];
  }
};

export const fetchChatByUsers = async (userId) => {
  if (!userId) {
    console.error('User ID is required');
    return null;
  }

  try {
    const { data, error } = await supabase
      .from('chats')
      .select('*')
      .or(`user_id_1.eq.${userId},user_id_2.eq.${userId}`);

    if (error) {
      console.error("Error fetching chat:", error);
      return null;
    }
    return data; // Devuelve todos los chats que coincidan
  } catch (error) {
    console.error("Unexpected error fetching chat:", error);
    return null;
  }
};
