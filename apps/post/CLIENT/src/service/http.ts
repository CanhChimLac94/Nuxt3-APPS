
export const _fetch = async (
  path,
  fetchOptions
) => {
  try {
    return $fetch(path, fetchOptions);
  } catch (error) {
    console.error(error)
    throw new Error(
      'Runtime error'
    )
  }
}

export const http = async (path, method, options:any = {}) => {
  options.method = method;
  return _fetch(path, options);
}

export const get = async (path, options:any = {}) => {
  return http(path, 'GET', options);
}

export const post = async (path, body = undefined) => {
  return http(path, 'POST', { body });
}

export const _get = get, $get = get, GET = get, $Get = get;
export const _post = post, $post = post, POST = post, $POST = post;

export default {
  http, get, post
}
