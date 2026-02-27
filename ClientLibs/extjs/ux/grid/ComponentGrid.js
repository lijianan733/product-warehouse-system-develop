/**
 * Created by nan on 2021/9/4
 * 每一条记录，用对应的组件来显示
 */
Ext.define("Ext.ux.grid.ComponentGrid", {
    extend: 'Ext.panel.Panel',
    alias: 'widget.componentgrid',
    width: '100%',
    bodyStyle: {
        'border-color': 'silver'
    },
    autoScroll: true,
    layout: 'fit',
    store: null,//需要已经实例化的store
    filterCfg: null,
    hasPagingBar: true,//是否有分页栏
    tbarCfg: null,
    componentViewCfg: null,
    /* @cfg 记录跨页选中的记录 */
    selectedRecords: null,
    innerPanelCfg: null,
    getView: function () {
        var me = this;
        var panel = this.items.items[0];
        var view = panel.items.items[0];
        me.view = view;
        return view;
    },
    constructor: function () {
        var me = this;
        me.selectedRecords = new Ext.util.MixedCollection();
        me.callParent(arguments);
        me.on('select', function (selectModel, record) {
            if (record) {
                this.selectedRecords.add(record.getId(), record);
            }
        });

        me.on('deselect', function (selectModel, record) {
            this.selectedRecords.removeAtKey(record.getId());
        });
        //用于设置初始选中的记录
        me.on('viewready', function (view) {
            var store = view.store;
            var selectRecords = view.ownerCt.ownerCt.selectedRecords;
            var idProperty = store.proxy.reader.getIdProperty();
            var records = [];
            for (var i = 0; i < selectRecords.length; i++) {
                var record = store.findRecord(idProperty, selectRecords.keys[i]);
                if (record) {
                    records.push(record);
                }
            }
            if (records && records.length > 0) {
                view.getSelectionModel().select(records, false, me.suppressSelectEvent);//不触发事件
            }
        });
        me.view.on('refresh', function (view) {
            var store = view.store;
            var selectRecords = view.ownerCt.ownerCt.selectedRecords;
            var idProperty = store.proxy.reader.getIdProperty();
            var records = [];
            for (var i = 0; i < selectRecords.length; i++) {
                var record = store.findRecord(idProperty, selectRecords.keys[i]);
                if (record) {
                    records.push(record);
                }
            }
            if (records && records.length > 0) {
                view.getSelectionModel().select(records, false, me.suppressSelectEvent);//不触发事件
            }
        });
    },
    initComponent: function () {
        var me = this;
        if (Ext.isEmpty(me.store)) {
            throw new Error('store配置不能为空')
        }
        var filter = Ext.create('Ext.ux.filter.Panel', Ext.Object.merge({
            xtype: 'uxfilter',
            header: false,
            dock: 'top',
            minHeight: 60,
            bodyStyle: {
                'border-color': 'silver'
            },
            searchActionHandler: function (btn) {
                var filter = btn.ownerCt.ownerCt;
                if (filter.isValid()) {
                    filter.ownerCt.store.loadPage(1);
                }
            },
            items: []
        }, me.filterCfg));
        me.tbar = filter;
        me.items = [
            {
                xtype: 'panel',
                autoScroll: true,
                border: false,
                layout: 'fit',
                bodyStyle: {
                    borderColor: 'silver',
                },
                tbar: Ext.Object.merge({
                    xtype: 'uxstandardtoolbar',
                    disabledButtons: ['export', 'import'],
                    hiddenButtons: ['read', 'clear', 'config', 'help'],
                }, me.tbarCfg),
                items: [
                    Ext.Object.merge({
                        xtype: 'componentview',
                        itemId: 'componentView',
                        store: me.store,
                    }, me.componentViewCfg)
                ]
            }
        ];
        me.bbar = Ext.Object.merge({
            hidden: !me.hasPagingBar,
            xtype: 'pagingtoolbar',
            store: me.store,
            displayInfo: true, // 是否 ? 示， 分 ? 信息
            emptyMsg: i18n.getKey('noData')
        }, me.bbarCfg);
        me.callParent();
        var p = me.store.getProxy();
        p.filter = filter;
        me.getView();
        me.relayEvents(me.view, [
            'beforeitemmousedown',
            'beforeitemmouseup',
            'beforeitemmouseenter',
            'beforeitemmouseleave',
            'beforeitemclick',
            'beforeitemdblclick',
            'beforeitemcontextmenu',
            'itemmousedown',
            'itemmouseup',
            'itemmouseenter',
            'itemmouseleave',
            'itemclick',
            'itemdblclick',
            'itemcontextmenu',
            'beforecellclick',
            'cellclick',
            'beforecelldblclick',
            'celldblclick',
            'beforecellcontextmenu',
            'cellcontextmenu',
            'beforecellmousedown',
            'cellmousedown',
            'beforecellmouseup',
            'cellmouseup',
            'beforecellkeydown',
            'cellkeydown',
            'beforecontainermousedown',
            'beforecontainermouseup',
            'beforecontainermouseover',
            'beforecontainermouseout',
            'beforecontainerclick',
            'beforecontainerdblclick',
            'beforecontainercontextmenu',
            'containermouseup',
            'containermouseover',
            'containermouseout',
            'containerclick',
            'containerdblclick',
            'containercontextmenu',
            'selectionchange',
            'beforeselect',
            'select',
            'beforedeselect',
            'deselect'
        ]);
    }
})