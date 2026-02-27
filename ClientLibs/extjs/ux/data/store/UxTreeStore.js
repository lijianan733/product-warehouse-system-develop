/**
 * Created by nan on 2018/7/10.
 */
Ext.define('Ext.ux.data.store.UxTreeStore', {
    extend: 'Ext.data.TreeStore',
    alias: 'widget.treestore',
    pageSize: 25,
    autoLoad: true,
    currentPage: 1,
    proxy: {
        reader: {}
    },
    rootName: 'root',//根节点的名称,处理各种不规范的根名称
    nodeParam: null,
    constructor: function (config) {
        var me = this;
        if (config) {
            me.proxy = Ext.Object.merge(me.proxy, config.proxy || {});
        }
        me.listeners = Ext.Object.merge(me.listeners || {}, {
            beforeload: function (store, operation, options) {
                //不为查询root节点下的子节点的查询时的操作,子节点不需要分页操作
                if (Ext.Array.contains(['root', '-1', -1, me.rootName], operation.id)) {//烦，'-1'也是根节点的标识，醉了
                    if (store.proxy.extraParams && store.proxy.extraParams.filter) {//查询root节点时不需isQueryChildren
                        var filtersArray = Ext.JSON.decode(store.proxy.extraParams.filter);
                        for (var i = 0; i < filtersArray.length; i++) {
                            var item = filtersArray[i];
                            if (item.name == 'isQueryChildren') {
                                filtersArray.splice(i, 1);
                                i--;
                            }
                        }
                        store.proxy.extraParams = Ext.Object.merge(store.proxy.extraParams, {filter: Ext.JSON.encode(filtersArray)});
                    }
                } else {
                    operation.page = 1;
                    operation.start = 0;
                    operation.limit = 1000;
                }
            }
        })
        me.callParent(arguments);
        me.proxy.reader = Ext.Object.merge(me.proxy.reader, {
            readRecords: function (data) {
                var me = this,
                    success,
                    recordCount,
                    records,
                    root,
                    total,
                    value,
                    message;
                if (me.lastFieldGeneration !== me.model.prototype.fields.generation) {
                    me.buildExtractors(true);
                }
                me.rawData = data;
                data = data.data.content || data.data;//强制使root节点指定data.content,但加载单独一条记录时，没有content
                success = true;
                recordCount = 0;
                records = [];
                if (me.successProperty) {
                    value = me.getSuccess(me.rawData);
                    if (value === false || value === 'false' || Ext.isEmpty(value)) {
                        success = false;
                    }
                }
                if (me.messageProperty) {
                    message = me.getMessage(data);
                }
                if (me.readRecordsOnFailure || success) {
                    root = data;
                    if (Ext.isEmpty(total)) {
                        total = me.rawData.data.totalCount;
                    }
                    if (root) {
                        records = me.extractData(root);
                        recordCount = records.length;
                    }
                }
                return new Ext.data.ResultSet({
                    total: total || recordCount,
                    count: recordCount,
                    records: records,
                    success: success,
                    message: message
                });
            }
        });
        /* me.on('beforeload', function (store, operation, options) {
         //不为查询root节点下的子节点的查询时的操作,子节点不需要分页操作
         if (operation.id != 'root') {
         operation.page = 1;
         operation.start = 0;
         operation.limit = 1000;
         }
         })*/
    },
    onProxyLoad: function (operation) {
        var me = this,
            successful = operation.wasSuccessful(),
            records = operation.getRecords(),
            node = operation.node,
            resultSet = operation.getResultSet();
        me.loading = false;
        if (resultSet && Ext.Array.contains(['root', '-1', -1, me.rootName], operation.id)) {
            me.treeTotalCount = resultSet.total;
        }
        node.set('loading', false);
        if (successful) {
            if (!me.clearOnLoad) {
                records = me.cleanRecords(node, records);
            }
            records = me.fillNode(node, records);
        }
        me.fireEvent('read', me, operation.node, records, successful);
        me.fireEvent('load', me, operation.node, records, successful);
        Ext.callback(operation.callback, operation.scope || me, [records, operation, successful]);
    },
    getTotalCount: function () {
        return this.treeTotalCount || 0;
    },
    nextPage: function (options) {
        this.loadPage(this.currentPage + 1, options);
    },
    previousPage: function (options) {
        this.loadPage(this.currentPage - 1, options);
    },
    load: function (options) {
        options = options || {};
        options.params = options.params || {};
        var me = this,
            node = options.node || me.tree.getRootNode();
        options.page = options.page || me.currentPage;
        options.start = (options.start !== undefined) ? options.start : (options.page - 1) * me.pageSize;
        options.limit = options.limit || me.pageSize;
        if (!node) {
            node = me.setRootNode({
                expanded: true
            }, true);
        }
        options.id = node.getId();
        options.idParam = node.get(me.nodeParam);
        if (me.clearOnLoad) {
            if (me.clearRemovedOnLoad) {
                me.clearRemoved(node);
            }
            me.tree.un('remove', me.onNodeRemove, me);
            node.removeAll(false);
            me.tree.on('remove', me.onNodeRemove, me);
        }
        Ext.applyIf(options, {
            node: node
        });
        me.callParent([options]);

        if (me.loading && node) {
            node.set('loading', true);
        }
        return me;
    },
    loadPage: function (page, options) {
        var me = this;
        me.currentPage = page;
        options = Ext.apply({
            page: page,
            start: (page - 1) * me.pageSize,
            limit: me.pageSize,
            addRecords: !me.clearOnPageLoad
        }, options);
        if (me.buffered) {
            options.limit = me.viewSize || me.defaultViewSize;
            return me.loadToPrefetch(options);
        }
        me.read(options);
    }
})
