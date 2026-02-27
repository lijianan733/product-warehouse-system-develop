/**
 * @class Ext.ux.Route
 * 打开指定navigator页面
 */
Ext.define('Ext.ux.Route', {



    constructor: function () {

        var me = this;
        this.callParent(arguments);

    },


    /**
     * 根据hash配置来显示页面
     */
    showPageByHash: function (navigation) {

        var me = this;

        if (Ext.isEmpty(location.hash) || location.hash.length == 1) {
            return;
        }
        var config = this.getHash();
        var keys = [];
        Ext.Object.each(config, function (key, value) {
            keys.push(key);
        });
        var pageId = config.pageId;
        var token = config.accessToken;
        if (token) {
            var sourceId = parseInt(config.sourceId);
            Ext.util.Cookies.set('token', token, null, '/'+top.pathName);
            var loginSource = Ext.create("CGP.login.store.LoginSource");
            loginSource.on('load', function (store) {
                var record = store.getById(sourceId);
                me.source = record.get('source');
                selectId = sourceId;
                //adminPath = record.get('adminPath');
                projectThumbServer = record.get('projectThumbServer');
                imageServer = record.get('imageServer');

                var user = {websiteName: record.get('name')};
                Ext.util.Cookies.set('currentUser', '', null, '/'+top.pathName);
                Ext.util.Cookies.set("user", JSON.stringify(user), null,location.hostname);
                Ext.util.Cookies.set('selectId', selectId, null, location.hostname);
                Ext.util.Cookies.set('projectThumbServer', projectThumbServer, null, location.hostname);
            });
            loginSource.load();
            if(!window.adminPath){
                location.reload();
            }
        }
        ;
        if (!pageId) {
            return;
        }
        var filter = config.filter;
        me.getUrlByNavigatorId(config,navigation);
    },

    /**
     * 获得hash中的参数
     */
    getHash: function () {
        return Ext.urlDecode(location.hash.substring(1));
    },

    /**
     * 获得对应navigator的url
     * @param id {Int} Navigator id
     */
    getUrlByNavigatorId: function (config, navigation) {
        var me = this;

        var params = '';
        Ext.Object.each(config, function (key, value) {
            if (key == 'pageId') {

            } else {
                params = params + '&' + key + '=' + value
            }
        })
        var me = this;
        /*Ext.Ajax.request({
            method: 'GET',
            url: adminPath + 'api/navigators/' + config.pageId,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (r, o) {
                var resp = Ext.decode(r.responseText);
                if (resp.success) {
                    me.showPageByNavigatorInfo(resp.data, config);
                } else {
                    Ext.Msg.alert(i18n.getKey('prompt'), resp.data.message);
                }
            },
            failure: function (r, o) {
                window.location.replace("");
                var resp = Ext.decode(r.responseText);
                window.alert(resp.data.message);
            }
        });
        Ext.Array.each(navigation,function (item,key){

        });*/
        function findNodeById(tree, id) {
            let result = null;
            if (!tree) {
                return;
            }
            for (let key in tree) {
                if (result !== null) {
                    break;
                }
                if (tree[key]._id == id) {
                    result = tree[key];
                    break;
                } else if (tree[key].items && tree[key].items.length > 0) {
                    result = findNodeById(tree[key].items, id);
                }
            }
            return result;
        }
        var navigationNode = findNodeById(navigation,config.pageId);
        me.showPageByNavigatorInfo(navigationNode, config);
    },

    /**
     * 在tab上显示出navigator所指向的信息
     */
    showPageByNavigatorInfo: function (record, config) {
        var me = this;
        var params = '';
        Ext.Object.each(config, function (key, value) {
            if (key == 'pageId') {

            } else {
                params = params + '&' + key + '=' + value
            }
        })
        var param = params.substring(1);
        var queryParam = location.search.substring(1);
        var title = record.text;
        var url = record.url;
        if (!Ext.isEmpty(param)) {
            if (url.indexOf('?') != -1) {
                param = '&' + param;
            } else {
                param = '?' + param;
            }
        }
        if (!Ext.isEmpty(queryParam)) {
            if (url.indexOf('?') != -1) {
                param = '&' + queryParam;
            } else {
                param = '?' + queryParam;
            }
        }
        var block = record.block;
        var leaf = record.leaf;


        var id = block + 'page';
        if (leaf) {
            if (url.indexOf('?') != -1) {
                url = url.substring(0, url.indexOf('?')) + '.html' + url.substring(url.indexOf('?'));
            } else {
                url = url + '.html';
            }
            url = path + 'partials/' + url + param; // + record.raw.block + '/' + url;
            if (config.openDetail == 'true' && config.orderId) {
                function a() {
                    var status = 1;
                    Ext.Ajax.request({
                        method: 'GET',
                        url: adminPath + 'api/users/containsRole?ids=7&ids=8&ids=9&ids=10',
                        headers: {
                            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                        },
                        success: function (resp, operation) {
                            var response = Ext.JSON.decode(resp.responseText);
                            if (response.success) {

                                if (response.data === true) {
                                    status = 2;
                                }
                                JSOpen({
                                    id: 'orderDetails',
                                    url: path + 'partials/order/details/details.html?id=' + config.orderId + '&status=' + status,
                                    title: i18n.getKey('orderDetails'),
                                    refresh: true
                                })
                            } else {
                                Ext.Msg.alert('提示', response.data.message);
                            }
                        },
                        failure: function (resp, operation) {
                            var response = Ext.JSON.decode(resp.responseText);
                            Ext.Msg.alert('提示', response.data.message);
                        }
                    })
                }

                a();
            } else {
                JSOpen({
                    id: id,
                    title: title,
                    url: url
                    //refresh: true
                });
            }
        }


    }
});
