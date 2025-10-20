import {
    type RouteConfig,
    index,
    route
} from '@react-router/dev/routes'

import Home from '@pages/Home/index'

export default [
    // index('@pages/Home/index.tsx'),
    route('*?', 'catchall.tsx')
] satisfies RouteConfig;