//检查页面上的动作按钮的权限
Ext.define('Ext.ux.permission.ActionChecker', {

    //动作按钮的标记属性 只检查带有该属性的组件的权限
    actionKey: 'action',
    //检查permission的url
    url: adminPath + 'api/permissions/check',
    //请求验证的参数名称
    parameterName: 'ps',
    //检查权限的调用方法
    method: 'GET',
    //查询的组件类型
    queryComponentType: 'component',
    //此次验证的componnet数组
    cmps: new Ext.util.MixedCollection(),
    //需要检查权限的组件的标记属性名
    permissionKey: 'action',
    //缓存的权限数组
    cachePermissions: new Ext.util.MixedCollection(),

    checkPermission: function () {
        var me = this;
        me.getNeedPermissionCheckComponents();
        me.getPermissionFromServer(me.setComponentDisableByPermissionInfo);
    },

    //获得所有的需要检查的组件  并放到cmps中
    getNeedPermissionCheckComponents: function () {
        var me = this,
            i = 0,
            cmps = this.cmps;
        //查找所有有action属性的component进行检查
        var cs = Ext.ComponentQuery.query(me.queryComponentType + '['+me.permissionKey+']');
        for (; i < cs.length; i++) {
            //action的值为需要进行验证的permission的值
            var permission = cs[i].action;
            if (cmps.get(permission) == null) {
                cmps.add(permission, [cs[i]]);
            } else {
                cmps.get(permission).push(cs[i]);
            }
        }

    },

    setComponentDisableByPermissionInfo: function () {

        var me = this,
            cmps = this.cmps,
            i = 0,
            key,
            value,
            cmp,
            permissions=this.cachePermissions;

        permissions.eachKey(function(key) {
            var value = permissions.get(key);
            cmp = cmps.get(key);
            //用户未拥有该组件权限  将组件visible设置为false
            if (value === false) {
                Ext.Array.each(cmp, function(c) {
                    c.setVisible(false);
                })
            }
        });

    },

    /**
     * 检查权限
     */
    getPermissionFromServer: function (fn) {
        var me = this,
            cmps = this.cmps;

        var ps = me.getKeys();
        if(Ext.isEmpty(ps)) {
            fn.call(me);
            return;
        }
        var params = {};
        params[me.parameterName] = ps;
        Ext.Ajax.request({
            method: me.method,
            params: params,
            url: me.url,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (r, o) {
                var response = Ext.JSON.decode(r.responseText);
                if (response.success === true) {
                    me.addPermissionInfoToCache(response.data);
                    fn.call(me);
                } else {
                    Ext.Msg.alert('检查页面组件权限失败！' + response.data.message);
                }
            },
            failure: function (response, options) {
                var resp = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert('检查页面组件权限失败！',resp.data.message);
            }

        });

    },
    //获得页面需要检查的权限的key
    getKeys: function () {
        var me = this,
            cmps = this.cmps,
            keys = [];
        cmps.eachKey(function (key) {
            //缓存中没有该权限信息时 去重新获取
            if(me.cachePermissions.get(key)===undefined) {
                keys.push(key);
            }
        });
        return keys;
    },

    //将查询到的权限信息放到缓存中
    addPermissionInfoToCache: function(permissions) {

        var me = this;
        Ext.Array.each(permissions, function(obj) {
            me.cachePermissions.add(obj.key,obj.value);
        });
    }
})