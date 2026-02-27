/**
 * 设置要添加到缓存的文件列表
 * @param resources
 * @returns {Promise<void>}
 */
const addResourcesToCache = async (resources) => {
    const cache = await caches.open('CGP');
    try {
        await cache.addAll(resources);
    } catch (e) {
        console.log(e);
    }
};
/**
 * 添加到缓存
 * @param request
 * @param response
 * @returns {Promise<void>}
 */
const putInCache = async (request, response) => {
    const cache = await caches.open('CGP');
    try {
        await cache.put(request, response);
    } catch (e) {
        console.log(e);
    }
};

const cacheFirst = async ({request, preloadResponsePromise, fallbackUrl}) => {
    //首先从缓存获取
    // First try to get the resource from the cache
    const responseFromCache = await caches.match(request);
    if (responseFromCache) {
        console.log(request.url)
        return responseFromCache;
    }

    // Next try to use the preloaded response, if it's there
    const preloadResponse = await preloadResponsePromise;
    if (preloadResponse) {
        console.info('using preload response', preloadResponse);
        putInCache(request, preloadResponse.clone());
        return preloadResponse;
    }
    //然后使用网络请求
    // Next try to get the resource from the network
    try {
        const responseFromNetwork = await fetch(request);
        // response may be used only once
        // we need to save clone to put one copy in cache
        // and serve second one
        putInCache(request, responseFromNetwork.clone());
        return responseFromNetwork;
    } catch (error) {
        const fallbackResponse = await caches.match(fallbackUrl);
        if (fallbackResponse) {
            return fallbackResponse;
        }
        // when even the fallback response is not available,
        // there is nothing we can do, but we must always
        // return a Response object
        return new Response('Network error happened', {
            status: 408,
            headers: {'Content-Type': 'text/plain'}
        });
    }
};

const enableNavigationPreload = async () => {
    if (self.registration.navigationPreload) {
        // Enable navigation preloads!
        await self.registration.navigationPreload.enable();
    }
};

self.addEventListener('activate', (event) => {
    event.waitUntil(enableNavigationPreload());
});

self.addEventListener('install', (event) => {
    try {
        event.waitUntil(
            //https://dev-sz-qpson-nginx.qppdev.com/product-library/ClientLibs/extjs/src/ux/util/ResourceInit.js?v=undefined
            addResourcesToCache([

                "/product-warehouse-system/ClientLibs/",
                /*   "/ClientLibs/extjs/ux/combined.js",
                "/ClientLibs/exclusive/js/valueexcombined.js",
                "/ClientLibs/extjs/ux/ux-all.js",
               "/ClientLibs/extjs/ext-lang.js",
               "/partials/test/app.js",
               "/partials/test/ext-all.js",
               "/ClientLibs/extjs/ux/path.js",
               "/ClientLibs/extjs/ux/config.js",
               "/ClientLibs/raven/cycle.js",
              "/ClientLibs/raven/raven.js",
                "/ClientLibs/exclusive/js/websiteInit.js",
                "/ClientLibs/pnotify/PNotify.js",
                "/ClientLibs/pnotify/dist/PNotifyMobile.js",
                "/ClientLibs/pnotify/dist/PNotify.css",
                "/ClientLibs/pnotify/dist/PNotifyMobile.css",
                "/ClientLibs/pnotify/dist/Material.css",
                "/ClientLibs/pnotify/dist/BrightTheme.css",
                "/ClientLibs/pnotify/dist/Angeler.css",
                "/ClientLibs/extjs/src/ux/util/ResourceInit.js",
                "/ClientLibs/codemirror/lint.css",
                "/ClientLibs/codemirror/codemirror.css",
                "/js/common/field/MaterialSelectField.js",
                "/js/material/store/Material.js",
                "/js/material/model/Material.js",
                "/ClientLibs/extjs/locale/ext-lang-zh_CN.js",
                "/partials/test/style.css",
                "/ClientLibs/extjs/resources/ext-theme-neptune/images/grid/loading.gif",
                "https://dev-sz-qpson-nginx.qppdev.com/file/file/f056d34f7ae6b123f76af2a7bb0833c7.jpg",*/
            ])
        );
    } catch (e) {
        console.log(e);
    }
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        cacheFirst({
            request: event.request,
            preloadResponsePromise: event.preloadResponse,
            fallbackUrl: '/simple-service-worker/gallery/myLittleVader.jpg'
        })
    );
});
