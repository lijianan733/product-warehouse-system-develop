Ext.define('Ext.ux.menu.DynamicMenu', {
    extend: 'Ext.menu.Menu'
    , alias: 'widget.dynmaicmenu'

    , mixins: {
        configurable: 'Ext.ux.util.Configurable'
    }

    , cfgModel: 'Ext.ux.configuration.MenuModel'

    , configErrorText: 'Error on loading dynamicMenu'

    /**
    * @cfg {String}  rootId
    * 根节点的唯一标识
    */
    , rootId: Ext.ux.util.emptyGuid

    /* @override */
    , initComponent: function () {
        this.callParent(arguments);
        this.loadConfig();
        this.add(Ext.create('Ext.menu.Item', {
            text: Ext.ux.util.loadingText
        }));
    }

    , loadConfigData: function (records) {
        var me = this, data = [];
        Ext.each(records, function (item) {
            data.push(item.data);
        }, this);
        me.suspendLayouts();
        me.removeAll();
        for (var i = 0; i < data.length; i++) {
            if (data[i]['ParentId'] == me.rootId) {
                me.addItem(me, data[i], data);
            }
        }
        me.resumeLayouts(true);
    }

    /**
    * 增加一个菜单项
    * @method addItem 
    * @param {Menu} menu the menu that item will add to
    * @param {Object} obj MenuModel
    * @param {Object} data MenuModel Collection
    */
    , addItem: function (menu, obj, data) {
        var item = Ext.create('Ext.menu.Item', {
            text: obj['Name']
            , iconCls: obj['Icon']
        });
        function getId(id) {
            if (id.lastIndexOf('/') > 0) {
                id = id.substring(0, id.lastIndexOf('/')).replace(/\//g, '_');
            }
            return id.toLowerCase();
        }
        if (obj['NavigateUrl']) {
            var url = obj['NavigateUrl'];
            item.setHandler(function () { Ext.ux.util.open({ id: getId(url), /*title: obj['Name'],*/url: url, target: obj['Target'] }); });
        }
        this.addSubMenu(item, obj, data);
        menu.add(item);
    }
    //@private add sub menu to item
    , addSubMenu: function (item, obj, data) {
        for (var i = 0; i < data.length; i++) {
            var d = data[i];
            if (d['ParentId'] == obj['Oid'] && d['ParentId'] != this.rootId) {
                if (!item.menu) {
                    item.menu = Ext.create('Ext.menu.Menu');
                    item.menu.ignoreParentClicks = true;
                }
                this.addItem(item.menu, d, data);
            }
        }
    }
})