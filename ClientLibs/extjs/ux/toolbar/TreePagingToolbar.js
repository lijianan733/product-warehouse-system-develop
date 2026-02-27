/**
 * @Description:
 * @author nan
 * @date 2023/2/13
 */
Ext.define('Ext.ux.toolbar.TreePagingToolbar', {
    extend: 'Ext.toolbar.Toolbar',
    alias: 'widget.treepagingtoolbar',
    displayMsg: '当前数量:{toRecord},总数:{total}',
    emptyMsg: 'No data to display',
    displayInfo: false,
    mixins: {
        bindable: 'Ext.util.Bindable'
    },
    initComponent: function () {
        var me = this;
        me.items = me.getPagingItems();
        me.callParent();
        me.addEvents();
        me.on('beforerender', me.onLoad, me, {single: true});
        me.bindStore(me.store || me.ownerCt.store || 'ext-empty-store', true);
    },
    getPagingItems: function () {
        var me = this;
        return [
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('每次加载条数'),
                labelWidth: 100,
                width: 200,
                editable: false,
                queryMode: 'local',
                value: me.getStore().pageSize,
                valueField: 'value',
                displayField: 'value',
                listeners: {
                    change: function (comp, newValue) {
                        var store = me.getStore();
                        var paging = comp.ownerCt;
                        var pageSize = comp.getValue();
                        store.pageSize = pageSize;
                        store.reload({
                            params: {start: 0, limit: pageSize},
                            callback: paging.doRefresh()
                        });
                    }
                },
                store: {
                    xtype: 'store',
                    fields: [
                        {name: 'value', type: 'int'}
                    ],
                    data: [
                        {value: 20},
                        {value: 50},
                        {value: 75}
                    ]
                }
            },
            {
                xtype: 'button',
                itemId: 'load',
                tooltip: '加载数据',
                overflowText: '加载数据',
                iconCls: Ext.baseCSSPrefix + 'tbar-page-next',
                handler: me.moveNext,
                scope: me
            },
            {
                itemId: 'refresh',
                tooltip: '刷新',
                overflowText: '刷新',
                iconCls: Ext.baseCSSPrefix + 'tbar-loading',
                handler: me.doRefresh,
                scope: me
            },
            '->',
            {
                xtype: 'displayfield',
                itemId: 'displayItem',
                value: '当前数量{currentCount},总数{totalCount},'
            }
        ];
    },
    /**
     * 更新统计信息
     */
    updateInfo: function () {
        var me = this,
            store = me.store,
            pageData = me.getPageData(),
            count, msg;
        count = store.getCount();
        if (count === 0) {
            msg = me.emptyMsg;
        } else {
            var tpl = new Ext.Template(me.displayMsg);
            msg = tpl.apply(pageData || {});
        }
        me.getComponent('displayItem').setValue(msg);
        console.log(msg);
    },
    getPageData: function () {
        var store = this.store,
            totalCount = store.getTotalCount();
        return {
            total: totalCount,
            currentPage: store.currentPage,
            pageCount: Math.ceil(totalCount / store.pageSize),
            fromRecord: ((store.currentPage - 1) * store.pageSize) + 1,
            toRecord: Math.min(store.currentPage * store.pageSize, totalCount)

        };
    },
    // @private
    readPageFromInput: function (pageData) {
        var inputItem = this.getInputItem(),
            pageNum = false,
            v;

        if (inputItem) {
            v = inputItem.getValue();
            pageNum = parseInt(v, 10);
            if (!v || isNaN(pageNum)) {
                inputItem.setValue(pageData.currentPage);
                return false;
            }
        }
        return pageNum;
    },
    onLoadError: function () {
        if (!this.rendered) {
            return;
        }
        this.setChildDisabled('#refresh', false);
    },
    /**
     * Refresh the current page, has the same effect as clicking the 'refresh' button.
     */
    doRefresh: function () {
        var me = this,
            current = me.store.currentPage;

        if (me.fireEvent('beforechange', me, current) !== false) {
            me.store.loadPage(current);
        }
    },
    getStoreListeners: function () {
        return {
            beforeload: this.beforeLoad,
            load: this.onLoad,
            exception: this.onLoadError
        };
    },


    /**
     * Unbinds the paging toolbar from the specified {@link Ext.data.Store} **(deprecated)**
     * @param {Ext.data.Store} store The data store to unbind
     */
    unbind: function (store) {
        this.bindStore(null);
    },


    /**
     * Binds the paging toolbar to the specified {@link Ext.data.Store} **(deprecated)**
     * @param {Ext.data.Store} store The data store to bind
     */
    bind: function (store) {
        this.bindStore(store);
    },
    onDestroy: function () {
        this.unbind();
        this.callParent();
    },
    beforeLoad: function () {
        if (this.rendered) {
            this.setChildDisabled('#refresh', true);
        }
    },
    getPageData: function () {
        var store = this.store,
            totalCount = store.getTotalCount();
        var results = {
            total: totalCount,
            currentPage: store.currentPage,
            pageCount: Math.ceil(totalCount / store.pageSize),
            fromRecord: ((store.currentPage - 1) * store.pageSize) + 1,
            toRecord: Math.min(store.currentPage * store.pageSize, totalCount)

        };
        console.log(results);
        return results;
    },
    onLoad: function () {
        var me = this,
            pageData,
            currPage,
            pageCount,
            afterText,
            count,
            isEmpty,
            item;
        count = me.store.getCount();
        isEmpty = count === 0;
        if (!isEmpty) {
            pageData = me.getPageData();
            currPage = pageData.currentPage;
            pageCount = pageData.pageCount;
        } else {
            currPage = 0;
            pageCount = 0;
        }

        Ext.suspendLayouts();
        me.setChildDisabled('#load', currPage >= pageCount);
        me.setChildDisabled('#refresh', false);
        me.updateInfo();
        Ext.resumeLayouts(true);
        if (me.rendered) {
            me.fireEvent('change', me, pageData);
        }
    },
    moveNext: function () {
        var me = this,
            total = me.getPageData().pageCount,
            next = me.store.currentPage + 1;

        if (next <= total) {
            if (me.fireEvent('beforechange', me, next) !== false) {
                me.store.nextPage();

            }
        }
    },
    setChildDisabled: function (selector, disabled) {
        var item = this.child(selector);
        if (item) {
            item.setDisabled(disabled);
        }
    },
})
